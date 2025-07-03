import {useEffect, useState} from "react";
import axios from "axios";

const useResource = (baseUrl) => {
  const [resources, setResources] = useState([])

  useEffect(() => {
    axios.get(baseUrl).then((res) => setResources(res.data))
  }, [baseUrl]);

  const create = async (resource) => {
    const response = await axios.post(`${baseUrl}`, resource)
    setResources((prev) => [...prev, response.data])
  }

  const service = {
    create
  }

  return [resources, service]
}

export default useResource