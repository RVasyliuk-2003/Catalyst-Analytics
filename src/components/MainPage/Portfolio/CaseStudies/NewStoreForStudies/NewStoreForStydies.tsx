import style from "./newStoreForStydies.module.scss";
import { useParams } from "react-router-dom";
import { caseStudiesData, caseStudiesDetails } from "../caseStudiesData";

const NewStoreForStydies = () => {
  const { id } = useParams();
  const caseItem = caseStudiesDetails.find((i) => i.id === Number(id));

  if (!caseItem) {
    return <p>Case study not found</p>;
  }
  return <section>{<h2>{caseItem?.client}</h2>}</section>;
};

export default NewStoreForStydies;
