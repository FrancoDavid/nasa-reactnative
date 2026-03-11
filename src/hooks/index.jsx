import { useNavigation } from "@react-navigation/native";

export const useNavigateDetail = ({ title, date, url, explanation }) => {
  const { navigate } = useNavigation();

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
