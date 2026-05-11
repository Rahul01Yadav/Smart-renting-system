import { Pie } from "react-chartjs-2";

export default function Graph({paid,due}){
  const data = {
    labels:["Paid","Due"],
    datasets:[{
      data:[paid,due]
    }]
  };

  return <Pie data={data}/>;
}