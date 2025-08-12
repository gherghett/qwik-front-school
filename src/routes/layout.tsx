import { component$, Slot } from '@builder.io/qwik';
import Header from '../components/header';
import ChartNav from '../components/chartnav'
 
export default component$(() => {
  return (
    <>
      <Header />
      <Slot /> {/* <== This is where the route will be inserted */}
      <ChartNav/>
    </>
  );
});