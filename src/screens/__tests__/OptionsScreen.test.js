import React from 'react';
import { render } from '@testing-library/react-native';

import OptionsScreen from '../OptionsScreen';

describe('<OptionsScreen />', () => {
  it('renders correctly', async () => {
    const { toJSON } = await render(<OptionsScreen />);

    expect(toJSON()).toMatchSnapshot();
  });
});
