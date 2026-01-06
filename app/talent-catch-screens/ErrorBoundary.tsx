import { ErrorBoundary } from "expo-router";
import { Alert, Button, ScrollView, Text } from "react-native";

const FallbackComponent = ({ error, componentStack, resetErrorBoundary }: any) => (
  <ScrollView style={{ padding: 20 }}>
    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>An error occurred:</Text>
    <Text style={{ marginTop: 10 }}>{error.message}</Text>

    <Text style={{ marginTop: 10, fontSize: 14 }}>
      <Text style={{ fontWeight: 'bold' }}>Error Stack:</Text> 
      {'\n'}{error.stack}
    </Text>

    <Text style={{ marginTop: 10, fontSize: 14 }}>
      <Text style={{ fontWeight: 'bold' }}>Component Stack:</Text> 
      {'\n'}{componentStack}
    </Text>

    <Button title="Try again" onPress={resetErrorBoundary} />
  </ScrollView>
);
/**@deprecated ErrorBoundaryHandler */
export default function ErrorBoundaryHandler({children}:any) {
return <></>
}