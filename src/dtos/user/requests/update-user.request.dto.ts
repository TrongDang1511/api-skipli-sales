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
  })
  .refine((data) => data.fullName !== undefined, {
    message: 'Vui lòng cung cấp họ tên cần cập nhật!',
  });

export type UpdateUserRequestDto = z.infer<typeof UpdateUserRequestSchema>;
