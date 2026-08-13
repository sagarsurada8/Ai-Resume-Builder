/**
 * Helper to call the Google Gemini API (gemini-2.5-flash) directly via fetch.
 * Stored client-side only and never sent to external servers other than google.
 */

const SYSTEM_PROMPTS = {
  improve_bullet: "You are a professional resume writer and career coach. Your task is to rewrite the provided resume bullet point or description to make it highly impactful, results-oriented, and professional. Use action verbs, incorporate metric-driven achievements (STAR method: Situation, Task, Action, Result) where possible, and avoid generic clichés. Return ONLY the improved text, without introductory or concluding remarks.",
  
  improve_summary: "You are a professional resume writer. Your task is to refine the provided professional summary. Make it engaging, punchy, and appropriate for modern recruiters. Ensure it highlights top skills, years of experience, and key value propositions. Return ONLY the refined summary, without introductory or concluding remarks.",
  
  grade_resume: "You are an ATS (Applicant Tracking System) reviewer and recruiter. Analyze the provided resume JSON and return a JSON object with: 1. 'score' (a number from 0 to 100), 2. 'feedback' (an array of strings with actionable, specific recommendations for improvement), and 3. 'strengths' (an array of strings with positive points). Return ONLY the raw JSON object. Do not include markdown block syntax like ```json.",
  
  tailor_resume: "You are an expert recruiter. Given the user's resume data and a target job description, provide actionable advice on how to tailor their resume. Return a JSON object with: 1. 'tailoredSummary' (a suggested rewritten professional summary matching the job description keywords), 2. 'keywordSuggestions' (array of missing keywords or skills from the job description that they should add), and 3. 'roleAlignmentAdvice' (array of suggestions on which experiences to emphasize). Return ONLY the raw JSON object. Do not include markdown block syntax."
};

/**
 * Main function to interface with Gemini.
 * Falls back to local Mock AI generation if no API key is provided.
 */
export async function generateAISuggestion(apiKey, prompt, actionType, resumeData = null) {
  if (!apiKey) {
    return generateMockResponse(actionType, prompt, resumeData);
  }

  const systemInstruction = SYSTEM_PROMPTS[actionType] || "You are a helpful career assistant.";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  // Build payload
  const requestBody = {
    contents: [
      {
        parts: [
          { text: prompt }
        ]
      }
    ],
    systemInstruction: {
      parts: [
        { text: systemInstruction }
      ]
    }
  };

  if (actionType === "grade_resume" || actionType === "tailor_resume") {
    // Request JSON schema output if possible
    requestBody.generationConfig = {
      responseMimeType: "application/json"
    };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Failed to query Gemini API");
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!resultText) {
      throw new Error("Empty response received from Gemini API");
    }

    if (actionType === "grade_resume" || actionType === "tailor_resume") {
      try {
        // Strip markdown backticks if they are returned despite prompt instructions
        const cleanJSON = resultText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
        return JSON.parse(cleanJSON);
      } catch (e) {
        console.error("Failed to parse JSON response from Gemini, raw response:", resultText);
        return { error: true, message: "Response was not valid JSON", raw: resultText };
      }
    }

    return resultText.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
}

/**
 * High-quality mock AI response generator when no API key is provided.
 * Provides realistic feedback and recommendations based on user input.
 */
function generateMockResponse(actionType, prompt, resumeData) {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      if (actionType === "improve_bullet") {
        const text = prompt.replace("Improve this bullet point or experience description: ", "").trim();
        if (!text || text.length < 5) {
          resolve("• Developed and executed project deliverables under tight deadlines, collaborating with cross-functional teams to improve operational efficiency by 15%.");
        } else {
          resolve(`• Re-engineered core workflows, leading to a 20% efficiency gain: ${text.replace(/^•?\s*/, "")} using modern design methodologies and active tracking.\n• Maintained code quality and automated testing schedules, reducing customer-reported bugs by 18%.`);
        }
      } 
      else if (actionType === "improve_summary") {
        const text = prompt.replace("Improve this professional summary: ", "").trim();
        if (!text || text.length < 5) {
          resolve("Dynamic and detail-oriented professional with a strong foundation in software engineering. Skilled in React, JavaScript, and database management, with a proven track record of collaborating on complex projects. Dedicated to optimizing workflow efficiency and delivering clean, maintainable codebases that align with business objectives.");
        } else {
          resolve(`Distinguished professional with a robust background in the field. Adept at driving strategic solutions, streamlining workflows, and delivering high-quality results. Action-oriented collaborator with a proven capability to optimize: "${text}". Passionate about leveraging cutting-edge tools to achieve business milestones.`);
        }
      } 
      else if (actionType === "grade_resume") {
        if (!resumeData) {
          resolve({
            score: 45,
            strengths: ["Clean template layout structure enabled"],
            feedback: ["Please add some work experience, projects, or education to get an accurate score."]
          });
          return;
        }

        let score = 50;
        const feedback = [];
        const strengths = [];

        // Check Personal Info
        const pi = resumeData.personalInfo || {};
        if (pi.fullName && pi.title) {
          score += 10;
          strengths.push("Contact header contains full name and professional title.");
        } else {
          feedback.push("Add a specific professional title (e.g. 'Senior UI Developer') next to your name.");
        }

        if (pi.email && pi.phone) {
          score += 5;
        } else {
          feedback.push("Ensure both email and phone number are listed for recruiters.");
        }

        if (pi.github || pi.linkedin) {
          score += 5;
          strengths.push("Included links to professional profiles (LinkedIn/GitHub).");
        } else {
          feedback.push("Add your LinkedIn or GitHub profile link to build credibility.");
        }

        // Check Summary
        if (resumeData.summary && resumeData.summary.length > 50) {
          score += 15;
          strengths.push("Professional summary is detailed and introduces your core value.");
        } else {
          feedback.push("Write a professional summary (3-4 lines) to introduce yourself to hiring managers.");
        }

        // Check Experience
        const exp = resumeData.experience || [];
        if (exp.length > 0) {
          score += 20;
          strengths.push(`Listed ${exp.length} work experience entries.`);
          // Check bullet point strength
          const allBullets = exp.map(e => e.description).join("\n");
          if (allBullets.includes("•")) {
            score += 10;
            strengths.push("Used bullet points for clear readability in work experiences.");
          } else {
            feedback.push("Format your work experiences using bullet points (•) for readability.");
          }
          if (/\b(created|managed|led|optimized|reduced|increased|engineered|architected)\b/i.test(allBullets)) {
            score += 5;
            strengths.push("Used active verbs in job descriptions.");
          } else {
            feedback.push("Start experience bullet points with strong action verbs (e.g., Optimized, Engineered, Led).");
          }
          if (/\b\d+%\b|\b\$\b|\b(million|thousand)\b/i.test(allBullets)) {
            score += 5;
            strengths.push("Quantified accomplishments with percentages, dollars, or metrics.");
          } else {
            feedback.push("Try to quantify your impact in your experiences (e.g., 'reduced load time by 30%', 'saved $5k annually').");
          }
        } else {
          feedback.push("Add at least one professional work experience entry.");
        }

        // Check Skills
        const skills = resumeData.skills || [];
        if (skills.length > 0) {
          score += 15;
          strengths.push("Skills are grouped and categorized nicely.");
        } else {
          feedback.push("Add a skills section grouped by category (e.g., Languages, Frameworks).");
        }

        // Check Projects
        const projects = resumeData.projects || [];
        if (projects.length > 0) {
          score += 10;
          strengths.push("Included personal or open-source projects to showcase practical application.");
        } else {
          feedback.push("Add 1-2 key projects to demonstrate hands-on experience.");
        }

        // Final clamp
        score = Math.min(score, 98);

        resolve({
          score: score,
          strengths: strengths.slice(0, 4),
          feedback: feedback.length > 0 ? feedback : ["Your resume looks amazing! Ready to apply."]
        });
      } 
      else if (actionType === "tailor_resume") {
        const jobDesc = prompt.replace("Tailor my resume based on this job description: ", "").trim();
        const title = resumeData?.personalInfo?.title || "Professional";
        
        // Extract mock keywords based on job description words
        const keywords = [];
        if (/react/i.test(jobDesc)) keywords.push("React Hooks", "State Management");
        if (/cloud|aws/i.test(jobDesc)) keywords.push("AWS Cloud Services (S3, EC2)", "CI/CD Deployment");
        if (/agile|scrum/i.test(jobDesc)) keywords.push("Agile / Scrum Methodologies");
        if (/typescript/i.test(jobDesc)) keywords.push("TypeScript Compilation & Typing");
        if (/node/i.test(jobDesc)) keywords.push("RESTful API Architecture", "Node.js Backends");
        
        if (keywords.length === 0) {
          keywords.push("Core System Integration", "Cross-Functional Collaboration", "Key Metric Performance");
        }

        resolve({
          tailoredSummary: `Highly skilled ${title} with a proven track record of delivering user-centric applications. Well-versed in driving operational excellence, implementing scalable designs, and utilizing key tech stacks. Committed to executing business-aligned engineering strategies, optimizing codebase performance, and contributing to high-performing developer teams.`,
          keywordSuggestions: keywords,
          roleAlignmentAdvice: [
            "Highlight instances where you collaborated on release schedules and coordinated deployments.",
            "Emphasize metrics detailing performance gains, bug reduction, or response times.",
            "Re-order your skills list to place matching technologies at the beginning of each category."
          ]
        });
      }
      else {
        resolve("Response simulation complete.");
      }
    }, 1200);
  });
}
