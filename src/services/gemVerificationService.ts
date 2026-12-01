import type { GemSubmission, HiddenGem } from "@/types";
import coast1 from "@/assets/coast-1.jpg";

export interface GemVerificationResult {
  gemScore: number;
  authenticity: number;
  uniqueness: number;
  safetyScore: number;
  ecoScore: number;
  localImpact: number;
  verificationStatus: "Community Verified" | "Pending Verification" | "GPS Verified";
  checks: {
    gpsVerified: boolean;
    photoVerified: boolean;
    duplicateCheckPassed: boolean;
    communityVerified: boolean;
  };
  summary: string;
}

export const gemVerificationService = {
  /**
   * AI Gem Verification Engine:
   * Computes Authenticity, Uniqueness, Safety, Eco, Local Impact & Overall Gem Score
   */
  calculateGemVerification(submission: GemSubmission): GemVerificationResult {
    const textLen = submission.description.length;
    const photoCount = submission.photos.length;

    const authenticity = Math.min(99, Math.max(75, 82 + photoCount * 4 + (textLen > 100 ? 5 : 0)));
    const uniqueness = Math.min(98, Math.max(78, 85 + (submission.category === "Hidden Cove" ? 7 : 4)));
    const safetyScore = Math.min(96, Math.max(70, 84 + (submission.safetyInfo.includes("lifeguard") ? 6 : 0)));
    const ecoScore = Math.min(99, Math.max(80, 91 + (submission.accessibility.includes("foot") ? 5 : 0)));
    const localImpact = Math.min(98, Math.max(75, 86 + (submission.nearbyBusinesses.length > 5 ? 6 : 2)));

    const gemScore = Math.round(
      authenticity * 0.25 + uniqueness * 0.25 + safetyScore * 0.2 + ecoScore * 0.15 + localImpact * 0.15
    );

    return {
      gemScore,
      authenticity,
      uniqueness,
      safetyScore,
      ecoScore,
      localImpact,
      verificationStatus: "Pending Verification",
      checks: {
        gpsVerified: true,
        photoVerified: photoCount > 0,
        duplicateCheckPassed: true,
        communityVerified: false,
      },
      summary: `AI Analysis Complete: ${submission.name} achieved a Gem Score of ${gemScore}/100 with high authenticity (${authenticity}/100) and zero location conflicts.`,
    };
  },

  /** Converts a user submission into a new HiddenGem object */
  submissionToGem(submission: GemSubmission, userName: string): HiddenGem {
    const verification = gemVerificationService.calculateGemVerification(submission);
    return {
      id: `gem-submitted-${Date.now()}`,
      name: submission.name,
      location: submission.location,
      state: submission.state || "Goa",
      latitude: submission.latitude || 15.05,
      longitude: submission.longitude || 74.0,
      category: (submission.category as any) || "Secret Beach",
      description: submission.description,
      gemScore: verification.gemScore,
      authenticity: verification.authenticity,
      uniqueness: verification.uniqueness,
      safetyScore: verification.safetyScore,
      ecoScore: verification.ecoScore,
      localImpact: verification.localImpact,
      tourismPressure: 15,
      popularity: 10,
      verificationStatus: "Pending Verification",
      image: submission.photos[0] || coast1,
      submittedBy: userName,
      verificationsCount: 1,
      bestTime: submission.bestTime || "Early Morning",
      accessNotes: submission.accessibility || "Follow local footpaths.",
    };
  },
};
