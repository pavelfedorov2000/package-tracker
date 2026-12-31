import { useState } from 'react';
import { Button, Image, TouchableOpacity, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { rateApp } from '../../utils/rateApp';

import { styles } from './RatingBar.styles';

const MAX_RATING = [1, 2, 3, 4, 5];

export const RatingBar = () => {
  const [rating, setRating] = useState(0);

  return (
    <>
      <View style={styles.ratingBar}>
        {MAX_RATING.map((ratingValue) => (
          <TouchableOpacity
            activeOpacity={0.7}
            key={ratingValue}
            onPress={() => setRating(ratingValue)}
          >
            <Image
              style={styles.starImage}
              source={
                ratingValue <= rating
                  ? IMAGES.starFilledIcon
                  : IMAGES.starCornerIcon
              }
            />
          </TouchableOpacity>
        ))}
      </View>
      <View>
        <Button title='Rate App' onPress={rateApp} />
      </View>
    </>
  );
};
