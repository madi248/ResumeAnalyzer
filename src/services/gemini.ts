export interface AnalysisResult {
  atsScore: number;
  summary: string;
  skillGaps: string[];
  improvements: {
    section: string;
    suggestion: string;
    priority: "High" | "Medium" | "Low";
  }[];
  keywordsFound: string[];
  keywordsMissing: string[];
}

export async function analyzeResume(resumeText: string, jobDescription?: string): Promise<AnalysisResult> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ resumeText, jobDescription }),
  });

  if (!response.ok) {
    let errorMsg = 'Failed to analyze resume';
    try {
      const errorData = await response.json();
      if (errorData.error) errorMsg = errorData.error;
    } catch (e) {
      // JSON parse failed, ignore
    }
    throw new Error(`API Error: ${response.status} - ${errorMsg}`);
  }

  return response.json() as Promise<AnalysisResult>;
}
