// TODO: temporary logs of the main entities, remove at the end of the refactoring
export const logEntity = (name: string, value: unknown) => {
  if (__DEV__) {
    console.log(`[${name}]`, value);
  }
};
