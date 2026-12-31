import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { ActionCreatorsMapObject, bindActionCreators } from 'redux';

type TActionCreator = (...args: never[]) => unknown;

/** A thunk returns its own result after dispatch, a plain action returns itself. */
type TDispatchResult<TAction> = TAction extends (
  ...args: never[]
) => infer TResult
  ? TResult
  : TAction;

type TBoundActions<TCreators extends Record<string, TActionCreator>> = {
  [TKey in keyof TCreators]: (
    ...args: Parameters<TCreators[TKey]>
  ) => TDispatchResult<ReturnType<TCreators[TKey]>>;
};

/** Pass a constant object, otherwise the actions are bound again on every render. */
export const useBoundActions = <
  TCreators extends Record<string, TActionCreator>,
>(
  actionCreators: TCreators,
) => {
  const dispatch = useDispatch();

  return useMemo(
    () =>
      bindActionCreators(
        actionCreators as unknown as ActionCreatorsMapObject,
        dispatch,
      ) as unknown as TBoundActions<TCreators>,
    [actionCreators, dispatch],
  );
};
