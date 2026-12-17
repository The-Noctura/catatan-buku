import { createHashRouter } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';

// router = daftar alamat dan tampilannya
// createHashRouter = alamatnya memakai tanda #, misalnya /#/
export const router = createHashRouter([{ path: '/', element: <AppLayout /> }]);
