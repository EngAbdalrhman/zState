import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const PropertyDetails = () => {
  const { id } = useLocalSearchParams();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>property {id}</Text>
    </View>
  );
};

export default PropertyDetails;
