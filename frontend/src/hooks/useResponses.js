import { useResponseContext } from '../context/ResponseContext.jsx';

export const useResponses = () => {
  const context = useResponseContext();
  return context;
};
