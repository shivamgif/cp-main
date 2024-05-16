"use client"

import { Center, Loader, Stack, Title } from "@mantine/core"
import { useQuery } from "@tanstack/react-query"
import { DataTable, type DataTableSortStatus } from "mantine-datatable"
import Link from "next/link"
import { getChallenges } from "../../api/wrappers"
import { GetChallengesOutput } from "../../api/types"
import { useSettings } from "../contexts/settingsProvider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import sortBy from "lodash.sortby"

type Challenge = GetChallengesOutput[number]

export default function Challenges() {
  const router = useRouter()

  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<Challenge>>({
    columnAccessor: "id",
    direction: "desc",
  })

  const {
    settings: { userId, engineId },
    settingsLoading,
  } = useSettings()

  const { isLoading, error, data } = useQuery({
    queryKey: [`getChallenges`],
    queryFn: function () {
      if (userId) {
        return getChallenges({ userId })
      } else {
        throw new Error("UserId not set.")
      }
    },
  })

  const [records, setRecords] = useState<GetChallengesOutput | undefined>(
    undefined
  )

  useEffect(() => {
    const sorted = sortBy(data, sortStatus.columnAccessor) as Challenge[]
    setRecords(sortStatus.direction === "asc" ? sorted.reverse() : sorted)
  }, [sortStatus, data])

  if (!userId && !settingsLoading) {
    return (
      <div>
        Please select User and Engine on the Settings Page:{" "}
        <Link href="/settings">Settings</Link>
      </div>
    )
  }

  return (
    <Stack p={10}>
      <Title>Challenges</Title>
      <Stack style={{ minHeight: "100px" }} p={20} w={"80%"}>
        {isLoading || settingsLoading ? (
          <Center style={{ height: "100vh" }}>
            <Loader size="xl" />
          </Center>
        ) : !userId ? (
          <div>
            Please select User and Engine on the Settings Page:{" "}
            <Link href="/settings">Settings</Link>
          </div>
        ) : (
          <DataTable
            highlightOnHover
            withTableBorder
            withColumnBorders
            withRowBorders
            textSelectionDisabled
            columns={[
              { accessor: "id", title: "#", sortable: true },
              { accessor: "name", title: "Name", sortable: true },
              { accessor: "branchName", title: "Branch", sortable: true },
              { accessor: "endDate", title: "End Date", sortable: true },
              {
                accessor: "plagiarismCheckStatus",
                title: "Check Status",
                sortable: true,
              },
            ]}
            records={records}
            onRowClick={({ record }) => {
              router.push(`/challenges/${record.id}`)
            }}
            sortStatus={sortStatus}
            onSortStatusChange={setSortStatus}
          />
        )}
      </Stack>
    </Stack>
  )
}
