/**
 * ==============================================================================
 * DỰ ÁN: SKIPLI SALES INTERNAL CRM
 * FILE: backend/src/dtos/user/requests/update-user.request.dto.ts
 * PHÂN LOẠI: USER / REQUEST
 * VAI TRÒ: DTO Xác Thực Đầu Vào Khi Admin Cập Nhật Hồ Sơ Nhân Viên
 * ==============================================================================
 */

import { z } from 'zod';

export const UpdateUserRequestSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Họ và tên nhân viên phải từ 2 ký tự trở lên!')
      .optional(),
    salesPrefix: z
      .string()
      .trim()
      .min(1, 'Tiền tố tối thiểu 1 ký tự')
      .max(4, 'Tiền tố tối đa 4 ký tự')
      .transform((val) => val.toUpperCase())
      .optional(),
  })
  .refine((data) => data.fullName !== undefined || data.salesPrefix !== undefined, {
    message: 'Vui lòng cung cấp ít nhất họ tên hoặc tiền tố cần cập nhật!',
  });

export type UpdateUserRequestDto = z.infer<typeof UpdateUserRequestSchema>;
