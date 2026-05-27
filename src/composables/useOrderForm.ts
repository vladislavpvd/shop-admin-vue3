import { useForm } from 'vee-validate'
import * as yup from 'yup'

export function useOrderForm() {
  const schema = yup.object({
    customerName: yup.string().required('Имя клиента обязательно'),
    customerId: yup.number().required('ID клиента обязателен').positive(),
    totalAmount: yup.number().required('Сумма обязательна').min(100, 'Минимум 100 ₽'),
    status: yup
      .string()
      .oneOf(['new', 'processing', 'shipped', 'delivered', 'cancelled'])
      .required(),
  })

  const { values, errors, handleSubmit, defineField, setValues } = useForm({
    validationSchema: schema,
  })

  const [customerName] = defineField('customerName')
  const [customerId] = defineField('customerId')
  const [totalAmount] = defineField('totalAmount')
  const [status] = defineField('status')

  return {
    values,
    errors,
    handleSubmit,
    setValues,
    customerName,
    customerId,
    totalAmount,
    status,
  }
}
