import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { useNavigate } from "@builder.io/qwik-city";
import { useVisibleTask$ } from "@builder.io/qwik";


export default component$(() => {
  const nav = useNavigate();

  useVisibleTask$(() => {
    nav('/retention');
  });

  return null;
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
