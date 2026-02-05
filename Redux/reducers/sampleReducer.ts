interface SampleState {
  sample: string | null;
}

const initialState: SampleState = {
  sample: null,
};

const sampleReducer = (state = initialState, action: any): SampleState => {
  switch (action.type) {
    case 'SET_TOKEN':
      return {...state, sample: action.payload};
    default:
      return state;
  }
};

export default sampleReducer;