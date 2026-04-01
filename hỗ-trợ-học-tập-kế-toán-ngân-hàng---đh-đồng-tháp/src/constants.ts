export interface BankingModule {
  id: string;
  title: string;
  description: string;
  theory: string;
  process?: string[];
  examples: {
    title: string;
    content: string;
  }[];
  exercises: {
    question: string;
    solution: string;
  }[];
}

export const BANKING_MODULES: BankingModule[] = [
  {
    id: 'capital-mobilization',
    title: 'Kế toán Huy động vốn',
    description: 'Nghiệp vụ nhận tiền gửi tiết kiệm, tiền gửi thanh toán và phát hành giấy tờ có giá.',
    theory: `
### 1. Khái niệm
Huy động vốn là nghiệp vụ ngân hàng nhận tiền từ các tổ chức, cá nhân để tạo lập nguồn vốn kinh doanh.

### 2. Các hình thức huy động
- Tiền gửi không kỳ hạn (Tiền gửi thanh toán)
- Tiền gửi có kỳ hạn
- Tiền gửi tiết kiệm (không kỳ hạn, có kỳ hạn)
- Phát hành giấy tờ có giá (Chứng chỉ tiền gửi, Kỳ phiếu, Trái phiếu)

### 3. Nguyên tắc kế toán
- Ghi nhận nợ phải trả khi nhận tiền.
- Tính và trả lãi theo đúng cam kết.
- Phân bổ chi phí lãi định kỳ.
    `,
    process: [
      'Khách hàng lập phiếu gửi tiền/giấy gửi tiết kiệm.',
      'Kế toán kiểm tra thông tin, đối chiếu CMND/CCCD.',
      'Thủ quỹ thu tiền và ký xác nhận.',
      'Kế toán hạch toán vào hệ thống và giao chứng từ cho khách hàng.'
    ],
    examples: [
      {
        title: 'Gửi tiết kiệm bằng tiền mặt',
        content: 'Khách hàng A gửi tiết kiệm 100 triệu đồng, kỳ hạn 6 tháng, lãi suất 6%/năm, trả lãi sau.\n\nĐịnh khoản:\nNợ TK 1011: 100.000.000\n  Có TK 4232: 100.000.000'
      }
    ],
    exercises: [
      {
        question: 'Ngày 01/03, khách hàng B gửi tiết kiệm 50 triệu, kỳ hạn 3 tháng, lãi suất 5%/năm. Hãy định khoản nghiệp vụ nhận tiền và tính lãi dự trả vào cuối tháng 03.',
        solution: '1. Nhận tiền:\nNợ TK 1011: 50.000.000\n  Có TK 4232: 50.000.000\n\n2. Dự trả lãi cuối tháng 3 (30 ngày):\nSố lãi = 50.000.000 * 5% * 30 / 360 = 208.333\nNợ TK 801: 208.333\n  Có TK 4913: 208.333'
      }
    ]
  },
  {
    id: 'lending-operations',
    title: 'Kế toán Nghiệp vụ Cho vay',
    description: 'Hạch toán giải ngân, thu nợ gốc và lãi vay.',
    theory: `
### 1. Phân loại nợ
- Nợ đủ tiêu chuẩn (Nhóm 1)
- Nợ cần chú ý (Nhóm 2)
- Nợ dưới tiêu chuẩn (Nhóm 3)
- Nợ nghi ngờ (Nhóm 4)
- Nợ có khả năng mất vốn (Nhóm 5)

### 2. Phương thức cho vay
- Cho vay từng lần
- Cho vay theo hạn mức tín dụng
- Cho vay trả góp

### 3. Nguyên tắc kế toán
- Giải ngân: Ghi tăng dư nợ cho vay.
- Thu nợ: Ưu tiên thu nợ gốc trước hoặc theo thỏa thuận.
- Lãi vay: Hạch toán vào thu nhập khi thu được tiền hoặc dự thu (đối với nợ nhóm 1).
    `,
    examples: [
      {
        title: 'Giải ngân cho vay',
        content: 'Ngân hàng giải ngân cho Công ty X vay 500 triệu bằng chuyển khoản vào tài khoản tiền gửi của công ty.\n\nĐịnh khoản:\nNợ TK 2111: 500.000.000\n  Có TK 4211: 500.000.000'
      }
    ],
    exercises: [
      {
        question: 'Khách hàng đến hạn trả nợ gốc 100 triệu và lãi 2 triệu bằng tiền mặt. Hãy định khoản.',
        solution: 'Nợ TK 1011: 102.000.000\n  Có TK 2111: 100.000.000\n  Có TK 702: 2.000.000'
      }
    ]
  },
  {
    id: 'payment-services',
    title: 'Kế toán Thanh toán qua Ngân hàng',
    description: 'Sử dụng các phương thức thanh toán không dùng tiền mặt: Ủy nhiệm chi, Ủy nhiệm thu, Séc...',
    theory: `
### 1. Các phương thức thanh toán
- **Séc (Cheque):** Lệnh trả tiền của chủ tài khoản.
- **Ủy nhiệm chi (UNC):** Khách hàng yêu cầu ngân hàng trích tiền trả cho người thụ hưởng.
- **Ủy nhiệm thu (UNT):** Người thụ hưởng yêu cầu ngân hàng thu tiền từ người trả tiền.
- **Thẻ ngân hàng:** Thanh toán qua POS, ATM.

### 2. Kế toán thanh toán cùng hệ thống
- Xảy ra khi người trả và người nhận cùng mở tài khoản tại một ngân hàng (hoặc cùng hệ thống).
    `,
    examples: [
      {
        title: 'Thanh toán bằng UNC cùng chi nhánh',
        content: 'Khách hàng A lập UNC trả tiền cho khách hàng B 20 triệu, cả hai cùng mở tài khoản tại chi nhánh.\n\nĐịnh khoản:\nNợ TK 4211 (A): 20.000.000\n  Có TK 4211 (B): 20.000.000'
      }
    ],
    exercises: [
      {
        question: 'Khách hàng nộp Séc chuyển khoản kèm Bảng kê nộp séc để thu tiền từ khách hàng khác cùng chi nhánh, số tiền 15 triệu. Hãy định khoản.',
        solution: 'Nợ TK 4211 (Người trả): 15.000.000\n  Có TK 4211 (Người nhận): 15.000.000'
      }
    ]
  }
];
