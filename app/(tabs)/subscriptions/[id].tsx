import { useLocalSearchParams, Link } from 'expo-router'
import {View, Text} from 'react-native'

const SubscriptionsDetails = () => {
    const {id} = useLocalSearchParams<{ id: string }>();
    return (
        <View>
            <Text>Subscription Details: </Text>'
            <Link href="/">Go Back</Link>
        </View>
    )
}

export default SubscriptionsDetails