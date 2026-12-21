// ---Dependencies
import type { ReactElement, ReactNode } from 'react';
// ---Components
import { Spinner } from 'src/common/Spinner/Spinner';
// ---Config
import { useAppInfoStore } from 'src/store/appInfo';
// ---Styles
import style from './BlockingProvider.module.scss';

interface Props {
  children: ReactNode;
}

/**
 * BlockingProvider Component: Bloquea toda la app con un overlay mientras `blockingMsg` del store
 * appInfo tenga valor. Cualquier acción lo enciende con `update({ blockingMsg: '...' })`.
 */
export function BlockingProvider({ children }: Props): ReactElement {
  // -----------------------CONSTS, HOOKS, STATES
  const blockingMsg = useAppInfoStore((s) => s.blockingMsg);
  // -----------------------RENDER
  return (
    <>
      {children}
      {blockingMsg !== null && (
        <div className={style.BlockingProvider} role="alert" aria-busy="true">
          <Spinner />
          {!!blockingMsg && <p>{blockingMsg}</p>}
        </div>
      )}
    </>
  );
}
