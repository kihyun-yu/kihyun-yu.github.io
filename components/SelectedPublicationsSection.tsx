import React from "react";
import Publications from "./Publications";

export default function SelectedPublicationsSection() {
  return (
    <section className="flex flex-col gap-3">
      <h1 className="text-xl font-semibold">Publications</h1>
      <Publications />
    </section>
  );
}
