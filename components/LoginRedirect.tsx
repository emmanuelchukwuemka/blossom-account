import React from 'react'
import { StatusBar } from 'expo-status-bar'
import {
  StyleSheet,
  Text,
  View,
  Dimensions
} from 'react-native'
import { useSelector } from 'react-redux'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import SignInButton from './GetStartedButton'

const { width, height } = Dimensions.get('window')

const LoginRedirect = () => {
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)
  const router = useRouter()

  const handleSignIn = () => {
    router.replace('/login')
  }

  if (isLoggedIn) return null

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.card}>
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons
            name="account-lock-outline"
            size={72}
            color="#F67F00"
          />
        </View>

        <Text style={styles.title}>
          Login Required
        </Text>

        <Text style={styles.subtitle}>
          You need to sign in to view and manage your cart items.
        </Text>

        <View style={styles.buttonWrapper}>
          <SignInButton
            title="Sign in to continue"
            Onpress={handleSignIn}
          />
        </View>
      </View>
    </View>
  )
}

export default LoginRedirect
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: width * 0.06
  },

  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: height * 0.05,
    paddingHorizontal: width * 0.06,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4
  },

  iconWrapper: {
    backgroundColor: '#FFF3E6',
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.025
  },

  title: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
    textAlign: 'center'
  },

  subtitle: {
    fontSize: width * 0.04,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: height * 0.04
  },

  buttonWrapper: {
    width: '100%'
  }
})
