import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { useLocation } from "@builder.io/qwik-city";
import Chart from '../../components/chart';
import { frameworks, SurveyType, isSurveyType } from "../../data";


export default component$(() => {
  const location = useLocation();
  const chartType = location.params.chartType || "retention";
  
  if (!isSurveyType(chartType)) {
    return <div>Invalid chart type</div>;
  }

  return (
    <>
      <Chart data={frameworks} active={chartType}></Chart>
    </>
  );
});

export const head: DocumentHead = {
  title: "The Absolute State of Javascript",
  meta: [
    {
      name: "description",
      content: "Assignment in frameworks SUVNET24 ",
    },
  ],
};
