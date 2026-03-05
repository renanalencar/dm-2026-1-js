import { View, Switch, ScrollView, Text } from "react-native";
import { useState } from "react";

const News = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View>
      <ScrollView>
        <Switch value={darkMode} onValueChange={setDarkMode} />
        <Text>Lista de notícias...</Text>
      </ScrollView>
    </View>
  );
};

export default News;
