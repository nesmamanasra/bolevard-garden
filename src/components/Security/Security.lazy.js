import React, { lazy, Suspense } from 'react';

const LazySecurity = lazy(() => import('./Security'));

const Security = props => (
  <Suspense fallback={null}>
    <LazySecurity {...props} />
  </Suspense>
);

export default Security;
