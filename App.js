import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { getFontFamily } from './assets/fonts/helper'

const App = () => {
  return (
    <SafeAreaView>
      <Text
        style={{
          fontSize: 50,
          fontFamily: getFontFamily({ baseFont: 'Inter', weight: '100' }),
        }}
      >
        App
      </Text>
    </SafeAreaView>
  )
}

export default App
