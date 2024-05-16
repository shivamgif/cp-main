import axios from "axios"
import {
  GetChallengesInput,
  GetChallengesOutput,
  GetTestDataInput,
  GetTestDataOutput,
} from "./types"

export async function getChallenges(
  input: GetChallengesInput
): Promise<GetChallengesOutput> {
  /*const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/challenges`,
    {
      params: {
        user_id: input.userId,
      },
    }
  )
  return response.data*/
  const testData = [
    {
      id: 1,
      name: "Tensorflow Challenge 1",
      endDate: "2024-05-01 00:00:00",
      branchName: "Machine Learning in Python",
      plagiarismCheckStatus: "in_progress",
    } as const,
    {
      id: 2,
      name: "pyTorch Basics",
      endDate: "2024-04-01 00:00:00",
      branchName: "Machine Learning in Python",
      plagiarismCheckStatus: "terminated",
    } as const,
    {
      id: 3,
      name: "NextJS Task 1",
      endDate: "2020-06-01 00:00:00",
      branchName: "Web Development",
      plagiarismCheckStatus: "pending",
    } as const,
    {
      id: 4,
      name: "Java Development 1",
      endDate: "2023-10-01 00:00:00",
      branchName: "Introduction to Programming",
      plagiarismCheckStatus: "archived",
    } as const,
    {
      id: 5,
      name: "HTML Challenge 3",
      endDate: "2024-05-10 00:00:00",
      branchName: "Web Development",
      plagiarismCheckStatus: "in_progress",
    } as const,
  ]
  return testData
}

export async function getTestData(
  input: GetTestDataInput
): Promise<GetTestDataOutput> {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/posts/${input.id}`
  )
  return response.data
}
