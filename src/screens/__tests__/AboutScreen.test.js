import React from 'react';
import { render } from '@testing-library/react-native';

import AboutScreen from '../AboutScreen';

describe('<AboutScreen />', () => {
  it('renders correctly', async () => {
    const { toJSON } = await render(<AboutScreen />);

    expect(toJSON()).toMatchSnapshot();
  });
});
