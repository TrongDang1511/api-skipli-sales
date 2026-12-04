/**
 * ==============================================================================
 * DỰ ÁN: SKIPLI SALES INTERNAL CRM
 * FILE: backend/src/dtos/lead/requests/create-lead.request.dto.ts
 * PHÂN LOẠI: LEAD / REQUEST
 * VAI TRÒ: DTO Xác Thực Dữ Liệu Đầu Vào Khi Tạo Lead Mới (Client -> Server)
 * ==============================================================================
 */

import { z } from 'zod';

export const CreateLeadRequestSchema = z.object({
  // 3 TRƯỜNG BẮT BUỘC CỐT LÕI (REQUIRED)
  restaurantName: z
    .string({ required_error: 'Vui lòng nhập tên nhà hàng, quán ăn!' })
    .min(2, 'Tên nhà hàng phải có ít nhất 2 ký tự!')
    .trim(),
  state: z
    .string({ required_error: 'Vui lòng chọn bang!' })
    .length(2, 'Mã bang phải đúng 2 ký tự viết hoa (VD: VA, CA, TX)!')
    .transform((val) => val.toUpperCase().trim()),
  hotline: z
    .string({ required_error: 'Vui lòng nhập số điện thoại chính của nhà hàng!' })
    .min(10, 'Số điện thoại phải có ít nhất 10 chữ số!')
    .trim(),

  // CÁC TRƯỜNG TÙY CHỌN (OPTIONAL)
  address: z.string().optional().default(''),
  ownerName: z.string().optional().default(''),
  ownerPhone: z.string().optional().default(''),
  ownerEmail: z
    .string()
    .email('Địa chỉ email không đúng định dạng!')
    .optional()
    .or(z.literal('')),
  ownerFacebookUrl: z
    .string()
    .url('Đường dẫn Facebook chủ quán không hợp lệ!')
    .optional()
    .or(z.literal('')),
  websiteUrl: z
    .string()
    .trim()
    .refine(
      (val) => val === '' || /^https?:\/\/.+/i.test(val) || /^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(val),
      'Đường dẫn Website không hợp lệ (VD: https://nhahang.com)!'
    )
    .optional()
    .or(z.literal('')),
  googleMapsUrl: z
    .string()
    .url('Đường dẫn Google Maps không hợp lệ!')
    .optional()
    .or(z.literal('')),
  facebookUrl: z
    .string()
    .url('Đường dẫn Facebook không hợp lệ!')
    .optional()
    .or(z.literal('')),
  status: z
    .enum(['NEW', 'CALLING', 'LOW_INTERESTED', 'HIGH_INTERESTED', 'HOT_LEAD', 'WON', 'LOST'])
    .optional()
    .default('NEW'),
  posSystem: z.string().optional().default('Checking...'),
  onlineOrdering: z
    .union([z.array(z.string()), z.string()])
    .optional()
    .transform((val) => {
      if (!val) return [] as string[];
      const rawList = Array.isArray(val) ? val : val.split(',');
      const cleaned = rawList.map((item) => item.trim()).filter((item) => item.length > 0);
      return Array.from(new Set(cleaned));
    }),
  reviewRating: z
    .union([z.number(), z.string(), z.null()])
    .optional()
    .transform((val) => {
      if (val === undefined || val === null || val === '') return null;
      const normalized = typeof val === 'string' ? val.replace(',', '.').trim() : val;
      const num = Number(normalized);
      if (Number.isNaN(num)) return NaN;
      return Math.round(num * 10) / 10;
    })
    .refine((val) => val === null || (!Number.isNaN(val) && val >= 0 && val <= 5), {
      message: 'Điểm sao review phải nằm trong khoảng từ 0.0 đến 5.0!',
    }),
  reviewCount: z.coerce.number().int().min(0, 'Review # không được âm!').optional().default(0),
  reviewUpdatedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày cập nhật review phải theo định dạng YYYY-MM-DD!')
    .nullable()
    .optional()
    .or(z.literal('')),
  saleNote: z.string().optional().default(''),
  aiEvaluation: z.string().optional().default(''),
  // Nguồn tạo Lead: mặc định 'IN' cho thao tác nhập tay/Excel; luồng AI truyền 'AI'
  source: z.enum(['IN', 'AI']).optional().default('IN'),
});

export type CreateLeadRequestDto = z.infer<typeof CreateLeadRequestSchema>;
