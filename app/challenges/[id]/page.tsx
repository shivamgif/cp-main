"use client"

import { Center, Loader, Text } from "@mantine/core"
import { useEffect, useState } from "react"
import { getTestData } from "../../../api/wrappers"

export default function Challenge({ params }: { params: { id: string } }) {
  const [data, setData] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getTestData({ id: params.id })
        setData(JSON.stringify(response))
      } catch (error) {
        setData(JSON.stringify(error))
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  return (
    <div>
      {loading ? (
        <Center style={{ height: "100vh" }}>
          {" "}
          {}
          <Loader size="xl" /> {}
        </Center>
      ) : (
        <Text>
          {data ? JSON.stringify(data, null, 2) : "No data received yet"}
        </Text>
      )}
    </div>
  )
}
