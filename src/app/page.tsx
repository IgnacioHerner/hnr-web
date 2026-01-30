import Header from "./components/layout/Header";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section id="inicio" className="h-[120vh] px-4 pt-10">Inicio</section>
        <section id="servicios" className="h-[120vh] px-4 pt-10">Servicios</section>
        <section id="hnr" className="h-[120vh] px-4 pt-10">Qué es HNR</section>
        <section id="contacto" className="h-[120vh] px-4 pt-10">Contacto</section>
      </main>
    </>
  );
}                   