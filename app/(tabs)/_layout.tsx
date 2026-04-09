import React from 'react'
import { Tabs } from 'expo-router'

const _Layout = () => {
    return (
        <Tabs>
            <Tabs.Screen name='index' options={{headerShown: false, title: 'Home'}} />
            <Tabs.Screen name='games' options={{headerShown: false, title: 'Games'}} />
            <Tabs.Screen name='score' options={{headerShown: false, title: 'Score'}} />
            <Tabs.Screen name='profile' options={{headerShown: false, title: 'Profile'}} />
        </Tabs>
    )
}
export default _Layout