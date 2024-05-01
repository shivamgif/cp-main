// GET /challenges?user_id=1234 + sorting/pagination
export type GetChallengesInput = {
  userId: number;
  sort: "endDate" | "branchName";
  page: number;
  limit: number;
};

export type GetChallengesOutput = {
  id: number;
  name: string;
  endDate: Date;
  branchName: string;
  plagiarismCheckStatus: "in_progress" | "terminated" | "pending";
}[];

// GET /plagiarism-check?challengeId=1234
export type GetPlagiarismCheckInput = {
  challengeId: number;
};

export type GetPlagiarismCheckOutput = {
  challengeId: number;
  challengeName: string;
  status: "in_progress" | "terminated" | "pending";
  reviewCases:
    | {
        id: string;
        similarity: number;
      }[]
    | undefined;
  averageSimilarity: number | undefined;
  highestSimilarity: number | undefined;
  archived: boolean;
};

// GET /review-case?id=1234
export type GetReviewCaseInput = {
  id: number;
};

export type GetReviewCaseOutput = {
  id: number;
  challengeId: number;
  challengeName: string;
  graph: {
    nodes: {
      teamId: number;
      students: {
        id: number;
        firstName: string;
        lastName: string;
      }[];
      submissionDirectory: string; //git url or something idk?
    };
    edges: {
      teamIds: number[];
      similarity: number;
    };
  };
  cheated: boolean | null;
  archived: boolean;
};

// PATCH /review-case?id=1234
export type PatchReviewCaseInput = {
  id: string;
  cheated: boolean;
};

export type PatchReviewCaseOutput = GetReviewCaseOutput;

// GET /overview?userId=1234
export type GetOverviewInput = {
  userId: number;
};

export type GetOverviewOutput = {
  unresolvedReviewCases: {
    id: number;
    challengeName: string;
    similarity: number;
  }[];
  challengesToBeChecked: {
    id: number;
    name: string;
    endDate: Date;
  }[];
  plagiarismChecksInProgressOrTerminated: {
    challengeId: number;
    challengeName: string;
    endDate: Date;
    status: "in_progress" | "terminated";
  }[];
};

// POST /plagiarism-check/initiate?challengeId=1234
export type InitiatePlagiarismCheckInput = {
  challengeId: string;
};

export type InitiatePlagiarismCheckOutput = GetPlagiarismCheckOutput;

// GET test data from https://jsonplaceholder.typicode.com/
export type GetTestDataInput = {
  id: string;
};

export type GetTestDataOutput = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
