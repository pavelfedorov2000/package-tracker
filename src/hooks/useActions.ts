import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from 'redux';

import ActionCreators from '../redux/actions/index';

type TActionCreators = typeof ActionCreators;

/** A thunk returns its own result after dispatch, a plain action returns itself. */
type TDispatchResult<TAction> = TAction extends (
  ...args: never[]
) => infer TResult
  ? TResult
  : TAction;

type TBoundActions = {
  [TKey in keyof TActionCreators]: (
    ...args: Parameters<TActionCreators[TKey]>
  ) => TDispatchResult<ReturnType<TActionCreators[TKey]>>;
};

export const useActions = () => {
  const dispatch = useDispatch();

  return useMemo(
    () =>
      bindActionCreators(ActionCreators, dispatch) as unknown as TBoundActions,
    [dispatch],
  );
};
