import { useNavigation, useRoute } from "@react-navigation/native";
import { PostImageNavigationProps, PostImageRouteProps } from "../types";

export const useNavigateDetail = ({ title, date, url, explanation }) => {
  const { navigate } = useNavigation<PostImageNavigationProps>();

  const onNavigateDetail = () => {
    navigate("Detail", {
      title,
      date,
      url,
      explanation,
    });
  };

  return {
    onNavigateDetail,
  };
};
