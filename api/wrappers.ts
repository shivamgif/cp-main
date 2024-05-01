import {
  GetChallengesInput,
  GetChallengesOutput,
  GetTestDataInput,
  GetTestDataOutput,
} from "./types";
import axios from "axios";

export async function getChallenges(
  input: GetChallengesInput
): Promise<GetChallengesOutput> {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/challenges`,
    {
      params: {
        user_id: input.userId,
        sort: input.sort,
        page: input.page,
        limit: input.limit,
      },
    }
  );
  return response.data;
}

export async function getTestData(
  input: GetTestDataInput
): Promise<GetTestDataOutput> {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/posts/${input.id}`
  );
  return response.data;
}
