import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Form, Input, InputNumber } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { bookSchema, type BookFormValues } from '../schemas/book.schema';

interface BookFormProps {
  defaultValues?: BookFormValues;
  onSubmit: (values: BookFormValues) => void;
  submitLabel: string;
  isSubmitting?: boolean;
}

export function BookForm({ defaultValues, onSubmit, submitLabel, isSubmitting }: BookFormProps) {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: defaultValues ?? { title: '', author: '', year: undefined },
  });

  return (
    <Form layout="vertical" onFinish={() => void handleSubmit(onSubmit)()}>
      {/* title */}
      <Form.Item
        label="Judul"
        validateStatus={errors.title ? 'error' : ''}
        help={errors.title?.message}
      >
        <Controller name="title" control={control} render={({ field }) => <Input {...field} />} />
      </Form.Item>

      {/* author */}
      <Form.Item
        label="Penulis"
        validateStatus={errors.author ? 'error' : ''}
        help={errors.author?.message}
      >
        <Controller name="author" control={control} render={({ field }) => <Input {...field} />} />
      </Form.Item>

      {/* year */}
      <Form.Item
        label="Tahun"
        validateStatus={errors.year ? 'error' : ''}
        help={errors.year?.message}
      >
        <Controller
          name="year"
          control={control}
          render={({ field }) => (
            <InputNumber
              style={{ width: '100%' }}
              value={field.value}
              onChange={(value) => field.onChange(value ?? undefined)}
              onBlur={field.onBlur}
            />
          )}
        />
      </Form.Item>

      <div className="mt-6 flex gap-3">
        <Button type="primary" htmlType="submit" loading={isSubmitting}>
          {submitLabel}
        </Button>
        <Button disabled={isSubmitting} onClick={() => navigate('/books')}>
          Batal
        </Button>
      </div>
    </Form>
  );
}
