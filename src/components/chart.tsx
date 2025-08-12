import { component$ } from "@builder.io/qwik";
import type { Framework } from "../../data";
import { SurveyType, startYear, endYear, frameworks } from "~/data";

interface Props {
  data : Framework[]
  active : SurveyType
}


export default component$<Props>((props) =>{
    const length : number = endYear - startYear + 1; //inclusive
    // console.log('startYear:', startYear);
    // console.log('endYear:', endYear);
    // console.log('length:', length);

    return (
        <main data-cy="chart" class="text-white max-w-screen-sm mx-auto  overflow-x-auto">
            <table class="w-full">
                <thead> 
                    <tr>
                        <th data-cy="chart-header-cell" ></th>
                        {Array.from({ length }, (_, i) => (
                            <th data-cy="chart-header-cell" key={startYear + i}>{startYear + i}</th>
                        ))}
                        <th data-cy="chart-header-cell"></th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.map((framework) => (
                        <tr class="h-8" key={framework.name}>
                            <td data-cy="chart-data-cell" style={"color:" + framework.color + ";"}>{framework.name}</td>
                            {Array.from({ length }, (_, i) => {
                                const currentYear = startYear + i;
                                const surveyData = framework.surveys.find(survey => survey.year === currentYear);
                                const value = surveyData ? surveyData[props.active] : null;
                                
                                return (
                                    <td data-cy="chart-data-cell" key={currentYear} class=" h-10 text-center">
                                        {
                                            value !== null ? 
                                                <div data-cy="chart-circle" class="h-10 w-10 mx-auto flex justify-center items-center rounded-full border-2 border-solid  text-center"
                                                    style={"border-color:"+ framework.color+";"}>
                                                    <span class="text-xs">{`${value}%`}</span>
                                                </div>
                                            : 
                                                ''
                                        }
                                    </td>
                                );
                            })}
                        <td data-cy="chart-data-cell" style={"color:" + framework.color + ";"}>{framework.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
});