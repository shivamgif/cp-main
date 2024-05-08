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
  plagiarismCheckStatus: "in_progress" | "terminated" | "pending" | "archived";
}[];

// GET /plagiarism-check?challengeId=1234
export type GetPlagiarismCheckInput = {
  challengeId: number;
};

export type GetPlagiarismCheckOutput = {
  challengeId: number;
  challengeName: string;
  status: "in_progress" | "terminated" | "archived";
  averageSimilarity: number | undefined;
  highestSimilarity: number | undefined;
};

// GET /code-comparisons?challengeId=1234
export type GetCodeComparisonsInput = {
  challengeId: number;
};

export type GetCodeComparisonsOutput = {
  id: number;
  teamA: {
    id: number;
    students: {
      id: number;
      firstName: string;
      lastName: string;
    }[];
    codebase: string;
  };
  teamB: {
    id: number;
    students: {
      id: number;
      firstName: string;
      lastName: string;
    }[];
    codebase: string;
  };
  similarity: number;
  cheated: boolean;
}[];

// PATCH /code-comparisons/{id}
export type PatchCodeComparisonInput = {
  id: string;
  cheated: boolean;
};

export type PatchCodeComparisonOutput = null;

// GET /overview?userId=1234
export type GetOverviewInput = {
  userId: number;
};

export type GetOverviewOutput = {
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

export type InitiatePlagiarismCheckOutput = null;

// GET /available-engines
export type GetAvailableEnginesInput = null;

export type GetAvailableEnginesOutput = {
  id: number;
  name: string;
  version: string;
}[];

// For the first prototype I would suggest a simple drop-down-menu on the settings-page for setting the user (instead of dealing with login stuff).
// GET /users
export type GetUsersInput = null;

export type GetUsersOutput = {
  id: number;
  firstName: string;
  lastName: string;
}[];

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
