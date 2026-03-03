import { useParams } from "react-router-dom";
import EditorLayout from "@/components/Layouts/EditorLayout";

const EditorPage = () => {
  const { templateId } = useParams();

  return <EditorLayout templateId={templateId} />;
};

export default EditorPage;
