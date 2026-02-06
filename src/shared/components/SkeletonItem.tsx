import { View, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    withRepeat,
    withTiming,
    useAnimatedStyle,
    withSequence
} from 'react-native-reanimated';
import { useEffect } from 'react';

const { width } = Dimensions.get('window');

export function SkeletonItem() {
    const opacity = useSharedValue(0.3);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.7, { duration: 1000 }),
                withTiming(0.3, { duration: 1000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <View className="bg-white mx-5 my-2 p-4 rounded-3xl shadow-sm border border-gray-100 flex-row items-center">
            <Animated.View
                className="w-14 h-14 bg-gray-200 rounded-full mr-4"
                style={animatedStyle}
            />

            <View className="flex-1 space-y-2">
                <Animated.View
                    className="h-5 bg-gray-200 rounded w-3/4"
                    style={animatedStyle}
                />
                <Animated.View
                    className="h-3 bg-gray-200 rounded w-1/2"
                    style={animatedStyle}
                />
            </View>

            <Animated.View
                className="w-8 h-8 rounded-full bg-gray-100 ml-2"
                style={animatedStyle}
            />
        </View>
    );
}
