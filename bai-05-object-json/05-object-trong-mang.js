// Dữ liệu giả lập theo dạng một API danh sách khách hàng hay trả về
const response = {
  status: 200,
  data: {
    total: 5,
    customers: [
      // Mỗi khách hàng là một object, trong đó contacts là mảng các liên hệ
      {
        id: 101,
        company: 'Công ty TNHH Sao Việt Logistics',
        taxCode: '0312345678',
        phone: '028 3822 1234',
        city: 'Hồ Chí Minh',
        isActive: true,
        createdAt: '2025-03-12',
        contacts: [
          { name: 'Nguyễn Thị Lan', email: 'lan.nguyen@saoviet.example.com', phone: '0901 234 567', isPrimary: true },
          { name: 'Trần Văn Hùng', email: 'hung.tran@saoviet.example.com', phone: '0912 345 678', isPrimary: false },
        ],
      },
      {
        id: 102,
        company: 'Công ty Cổ phần Thực phẩm Minh Phát',
        taxCode: '0108765432',
        phone: '024 3936 5678',
        city: 'Hà Nội',
        isActive: true,
        createdAt: '2025-05-20',
        contacts: [
          { name: 'Lê Minh Tuấn', email: 'tuan.le@minhphat.example.com', phone: '0988 111 222', isPrimary: true },
        ],
      },
      {
        id: 103,
        company: 'Công ty TNHH Nội thất Gỗ Xanh',
        taxCode: '0401122334',
        phone: '0236 3567 890',
        city: 'Đà Nẵng',
        isActive: false,
        createdAt: '2024-11-02',
        contacts: [
          { name: 'Phạm Thu Hà', email: 'ha.pham@goxanh.example.com', phone: '0935 456 789', isPrimary: true },
          { name: 'Võ Quốc Bảo', email: 'bao.vo@goxanh.example.com', phone: '0905 678 901', isPrimary: false },
        ],
      },
      {
        id: 104,
        company: 'Công ty Cổ phần Công nghệ Bình Minh',
        taxCode: '0315566778',
        phone: '028 3910 4455',
        city: 'Hồ Chí Minh',
        isActive: true,
        createdAt: '2025-08-01',
        contacts: [
          { name: 'Đặng Hoàng Nam', email: 'nam.dang@binhminhtech.example.com', phone: '0977 333 444', isPrimary: true },
          { name: 'Huỳnh Ngọc Mai', email: 'mai.huynh@binhminhtech.example.com', phone: '0938 555 666', isPrimary: false },
          { name: 'Bùi Thanh Tâm', email: 'tam.bui@binhminhtech.example.com', phone: '0868 777 888', isPrimary: false },
        ],
      },
      {
        id: 105,
        company: 'Hộ kinh doanh Cà phê Phố Núi',
        taxCode: '5800998877',
        phone: '0263 3821 999',
        city: 'Lâm Đồng',
        isActive: false,
        createdAt: '2024-07-15',
        contacts: [
          { name: 'Ngô Văn Đức', email: 'duc.ngo@phonui.example.com', phone: '0918 222 333', isPrimary: true },
        ],
      },
    ],
  },
};

// 1. In cả cục: phần lồng sâu bị ghi gọn thành [Object]
//console.log(response);

for (const customer of response.data.customers) {
  console.log(`${customer.company}: ${customer.contacts.length} liên hệ`);

  for (const contact of customer.contacts) {
    console.log(`  - ${contact.name} (${contact.email})`);
  }
}