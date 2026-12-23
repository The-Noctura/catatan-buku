import { useQueryClient } from '@tanstack/react-query';
import { Segmented } from 'antd';
import { useDemoStore, type DemoMode } from '../mocks/demo/demo.store';

const KETERANGAN: Record<DemoMode, string> = {
  normal: 'Mock berjalan seperti biasa.',
  400: 'Semua request dijawab 400 (isian tidak valid).',
  401: 'Semua request dijawab 401 (sesi berakhir).',
  500: 'Semua request dijawab 500 (kesalahan server).',
};

export function DemoPanel() {
  const mode = useDemoStore((state) => state.mode);
  const setMode = useDemoStore((state) => state.setMode);
  const queryClient = useQueryClient();

  const ubahMode = (nilai: DemoMode) => {
    setMode(nilai);
    void queryClient.invalidateQueries();
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-black/10 bg-white/90 p-3 backdrop-blur md:inset-x-auto md:right-4 md:bottom-4 md:rounded-2xl md:border md:shadow-lg">
      <div className="mb-2 text-xs font-medium tracking-wide text-neutral-500 uppercase">
        Demo mock (hanya development)
      </div>
      <Segmented<DemoMode>
        size="small"
        value={mode}
        onChange={ubahMode}
        options={[
          { label: 'Normal', value: 'normal' },
          { label: '400', value: 400 },
          { label: '401', value: 401 },
          { label: '500', value: 500 },
        ]}
      />
      <div className="mt-2 text-xs text-neutral-500">{KETERANGAN[mode]}</div>
    </div>
  );
}
