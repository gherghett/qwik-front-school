import { component$ } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";
import { surveys } from "~/data";


function capitalize(str : string) {
  if (!str) return ''; 
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default component$(() =>{
    const location = useLocation();
    const current = location.url.pathname;

    return (
        <footer class="mt-4 flex flex-row justify-around text-white max-w-screen-sm mx-auto">
            {Array.from(surveys, (s, _) => {
                const pathName = `/${s}/`;
                const isCurrent = pathName === current;
                return (
                    <a class={`p-2 ${isCurrent ? 'bg-gray-700' : 'bg-gray-600'} active:bg-gray-800`}
                    href={pathName}>{capitalize(s)}</a>
                );
            })}
        </footer>
    );
});