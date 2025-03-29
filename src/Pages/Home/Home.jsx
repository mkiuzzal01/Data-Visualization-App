import axios from "axios";
import React, { useEffect, useState } from "react";
import EndYear from "../../components/EndYear/EndYear";
import Loading from "../../components/Loading/Loading";

const Home = () => {
    const [loading,setLoading]=useState(true);
    const [initialData, setData] = useState([]);
  const getData = async () => {
    setLoading(true)
    const { data } = await axios.get("http://localhost:5000/all-data");
    setData(data);
    setLoading(false)
  };
  useEffect(() => {
    getData();
  }, []);
  return <div></div>;
};

export default Home;