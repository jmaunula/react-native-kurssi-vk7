import { StatusBar } from "expo-status-bar"
import { useState } from "react"
import { StyleSheet, View, Text, Image } from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import {
  Provider as PaperProvider,
  Card,
  Button,
  TextInput,
  ActivityIndicator,
} from "react-native-paper"
import { Weather } from "./types/Weather"

export default function App() {
  const [city, setCity] = useState<string>("")
  const [weather, setWeather] = useState<Weather | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>("")

  const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY

  const fetchWeather = async () => {
    if (!city) return

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fi`,
      )

      if (!response.ok) {
        throw new Error("City not found")
      }

      const data: Weather = await response.json()
      setWeather(data)
    } catch (error) {
      console.log(error)
      setError("Could not fetch weather data")
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Text>Weather app</Text>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              mode="outlined"
              placeholder="Enter city..."
              value={city}
              onChangeText={setCity}
            ></TextInput>
            <Button mode="contained" onPress={fetchWeather}>
              Search
            </Button>
          </View>

          <Card style={styles.weatherCard}>
            <Card.Content>
              {loading ? (
                <ActivityIndicator />
              ) : error ? (
                <Text>{error}</Text>
              ) : weather ? (
                <View>
                  <Text style={styles.city}>{weather.name}</Text>
                  <Text style={styles.temp}>
                    {Math.round(weather.main.temp)}°C
                  </Text>
                  <Image
                    source={{
                      uri: `http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
                    }}
                    style={styles.icon}
                  />
                  <Text style={styles.details}>
                    {weather.weather[0].description}
                  </Text>
                  <Text style={styles.details}>
                    Feels like {Math.round(weather.main.feels_like)}°C
                  </Text>
                  <Text style={styles.details}>
                    Wind {weather.wind.speed} m/s
                  </Text>
                </View>
              ) : (
                <Text>No data</Text>
              )}
            </Card.Content>
          </Card>

          <StatusBar style="auto" />
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    gap: 8,
    width: "100%",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  weatherCard: {
    flexDirection: "column",
    marginTop: 16,
    borderRadius: 8,
    alignItems: "center",
    padding: 16,
    fontSize: 24,
    backgroundColor: "#d6e4f7",
    textAlign: "center",
  },
  city: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },

  temp: {
    fontSize: 50,
    fontWeight: "bold",
    textAlign: "center",
  },

  details: {
    textAlign: "center",
    fontSize: 16,
  },
  icon: {
    width: 130,
    height: 130,
  },
})
