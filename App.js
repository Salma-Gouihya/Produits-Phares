import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {View,Text,Image,Button,FlatList,StyleSheet,ScrollView,} from "react-native";

export default function App() {
  const produits = [
    {
      id: "1",
      nom: "Baskets",
      prix: 49.99,
      image: "https://i5.walmartimages.com/asr/05ac15b9-c39a-430a-bebe-ac163f64b607.312ae53d88e8efe2109f05832717abc9.jpeg",
      description: "Des baskets confortables pour un usage quotidien.",
    },
    {
      id: "2",
      nom: "Sweat Hoodie",
      prix: 29.99,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrBfB6Rbv69eo_SVxQ1EG9yLvoV-YfFz0ieA&s",
      description:"Un sweat à capuche confortable pour les journées fraîches.",
    },
    {
      id: "3",
      nom: "Casquette",
      prix: 14.99,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaRAWxiqQG1kmZTv5-NPIjVlKvaME3ecNgjw&s",
      description:"Une casquette élégante pour compléter votre tenue.",
    },
    {
      id: "4",
      nom: "Pantalon Jeans",
      prix: 33.99,
      image:"https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1736527960-untitled-3-67815035563fa.jpg?crop=0.774xw:0.830xh;0.111xw,0.0871xh&resize=980:*",
      description:"Un jean confortable et stylé pour toutes les occasions.",
    },

  ];

  const [total, setTotal] = useState(0);

  const ajouterAuPanier = (prixProduit) => {
    setTotal(total + prixProduit);
  };

  const renderProduit = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.avatar} />

      <View style={styles.infoRow}>
        <Text style={styles.title}>{item.nom}</Text>
        <Text style={styles.price}>{item.prix.toFixed(2)}£</Text>
      </View>
      <Text>{item.description}</Text>

      <Button
        title="Ajouter au panier"
        onPress={() => ajouterAuPanier(item.prix)}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#817a7a69" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>

        <Text style={styles.sectionTitle}>Products Card</Text>

        <FlatList
          data={produits}
          renderItem={renderProduit}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </ScrollView>

      <View style={styles.panier}>
        <Text style={styles.totalText}>
          Total Panier : {total.toFixed(2)}£
        </Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 20,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 15,

  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "red",
  },

  panier: {
    backgroundColor: "#000",
    padding: 20,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },

  totalText: {
    
    color: "#fff",
    fontSize: 22,
    textAlign: "center",
    fontWeight: "700",
  },
});
