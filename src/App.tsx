import { useEffect, useState } from 'react';

import { Card, Col, Flex, Layout, Pagination, Row, Spin } from 'antd';
const { Header, Footer, Content } = Layout;

import productService from './service/product.service';
import { getErrorMessage } from './utils/get-error-message.util';

interface IProduct {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
}

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  color: '#fff',
  height: 64,
  paddingInline: 48,
  lineHeight: '64px',
  backgroundColor: '#4096ff',
};

const contentStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '20px',
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  color: '#fff',
  backgroundColor: '#4096ff',
};

const layoutStyle = {
  minHeight: '100vh',
};

function App() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);
  const [total, setTotal] = useState<number>(0);

  //Fetch witch Async, await + try-catch

  //   const fetchProducts = async () => {
  //     setIsLoading(true);
  //     try {
  //       const res = await fetch('https://dummyjson.com/products');
  //       const data = await res.json();
  //       setProducts(data.products);
  //     } catch (err) {
  //       console.log(err);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //Axios with Async, await + try-catch

  // const fetchProducts = async () => {
  //   setIsLoading(true);
  //   try {
  //     const res = await axios.get('https://dummyjson.com/products');
  //     setProducts(res.data.products);
  //   } catch (err: unknown) {
  //     console.log(err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchProducts();
  // }, []);

  // Fetch with then, catch, finally

  // useEffect(() => {
  //   const fetchProducts = () => {
  //     setIsLoading(true);

  //     fetch('https://dummyjson.com/products')
  //       .then((res) => res.json())
  //       .then((data) => setProducts(data.products))
  //       .catch((err) => console.log(err))
  //       .finally(() => setIsLoading(false));
  //   };

  //   fetchProducts();
  // }, []);

  // Axios with then, catch, finally

  useEffect(() => {
    const fetchProducts = (page: number, limit: number) => {
      setIsLoading(true);

      //   productService
      //     .findAll()
      //     .then((data) => setProducts(data.products))
      //     .catch((error: unknown) => {
      //       getErrorMessage(error);
      //     })
      //     .finally(() => setIsLoading(false));
      // };

      productService
        .findAllPaginated(page, limit)
        .then((data) => {
          setProducts(data.products);
          setTotal(data.total);
        })
        .catch((error: unknown) => {
          getErrorMessage(error);
        })
        .finally(() => setIsLoading(false));
    };

    fetchProducts(currentPage, pageSize);
  }, [currentPage, pageSize]);

  const handlePageChange = (page: number, pageSize: number) => {
    setCurrentPage(page);
    setPageSize(pageSize);
  };

  return (
    <>
      <Layout style={layoutStyle}>
        <Header style={headerStyle}>Header</Header>
        <Content style={contentStyle}>
          {!isLoading ? (
            <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
              {products.map((product) => {
                return (
                  <Col span={6} key={product.id}>
                    <Card
                      hoverable
                      style={{ marginBottom: '16px' }}
                      cover={
                        <img
                          draggable={false}
                          alt={product.title}
                          src={product.thumbnail}
                        />
                      }
                    >
                      <Card.Meta
                        title={product.title}
                        description={product.description}
                      />
                    </Card>
                  </Col>
                );
              })}
            </Row>
          ) : (
            <Flex
              style={{
                height: '80vh',
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Spin />
            </Flex>
          )}
        </Content>
        <Flex justify="center" style={{ marginBottom: '20px' }}>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={total}
            onChange={handlePageChange}
            showSizeChanger
            showTotal={(total) => `All ${total} products`}
          />
        </Flex>

        <Footer style={footerStyle}>Footer</Footer>
      </Layout>
    </>
  );
}

export default App;
