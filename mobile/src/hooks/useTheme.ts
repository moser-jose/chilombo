import { useColorScheme } from 'react-native'
import Theme from '../constants/Theme'
import { useThemeStore } from '../store/store'
import { Theme as ThemeType } from '../types/theme'

export const useTheme = () => {
	const deviceTheme = useColorScheme()
	const themePreference = useThemeStore(state => state.themePreference)
	const setThemePreference = useThemeStore(state => state.setThemePreference)

	const effectiveTheme: 'light' | 'dark' =
		themePreference === 'system'
			? deviceTheme === 'dark'
				? 'dark'
				: 'light'
			: themePreference
	const theme: ThemeType = Theme[effectiveTheme]

	return { themePreference, setThemePreference, effectiveTheme, theme }
}
