import React from 'react'
import { ColorValue } from 'react-native'
import { Tabs } from 'expo-router'

import { HomeSVG } from '@/src/components/svg/HomeSvg'
import { SVGProps } from '@/src/types/SVGProps'
import { CategorySVG } from '@/src/components/svg/CategorySVG'
import { MyServicesSVG } from '@/src/components/svg/MyServices'
import { SettingsSVG } from '@/src/components/svg/SettingsSvg'
import { useTheme } from '@/src/hooks/useTheme'

function TabBarIcon(props: {
	color: ColorValue
	height?: number
	width?: number
	Component: React.FC<SVGProps>
}) {
	const { Component, ...rest } = props
	return <Component {...rest} />
}

export default function TabLayout() {
	const { theme } = useTheme()

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: theme.colors.tabBarActiveTintColor,
				tabBarInactiveTintColor: theme.colors.muted,
				tabBarStyle: {
					backgroundColor: theme.colors.tabBarBackgroundColor,
				},
				tabBarLabelStyle: {
					fontFamily: theme.fonts.medium.fontFamily,
				},
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: 'Início',
					headerShown: false,
					tabBarIcon: ({ color }) => (
						<TabBarIcon
							height={22}
							width={22}
							Component={HomeSVG}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="(categories)"
				options={{
					title: 'Categorias',
					headerShown: false,
					tabBarIcon: ({ color }) => (
						<TabBarIcon
							height={22}
							width={22}
							Component={CategorySVG}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="(services)"
				options={{
					title: 'Meus Serviços',
					headerShown: false,
					tabBarIcon: ({ color }) => (
						<TabBarIcon
							height={22}
							width={22}
							Component={MyServicesSVG}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="(settings)"
				options={{
					title: 'Configurações',
					headerShown: false,
					tabBarIcon: ({ color }) => (
						<TabBarIcon
							height={22}
							width={22}
							Component={SettingsSVG}
							color={color}
						/>
					),
				}}
			/>
		</Tabs>
	)
}
