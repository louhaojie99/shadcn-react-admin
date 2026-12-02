import { useSearchParams } from "react-router"

export const useUrlParams = () => {
  const [searchParams] = useSearchParams()

  return Object.fromEntries(searchParams)
}
