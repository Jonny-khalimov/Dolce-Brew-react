import api from '../lib/api';
import { LoginInput, Member, MemberInput, MemberUpdateInput } from '../types/member';

function persistAuthToken(token?: string) {
  if (!token) return;
  document.cookie = `accessToken=${token}; path=/; max-age=${6 * 3600}`;
}

class MemberService {
  public async getTopUsers(): Promise<Member[]> {
    try {
      const result = await api.get('/member/top-users');
      console.log('getTopUsers:', result);

      return result.data;
    } catch (err) {
      console.log('Error, getTopUsers:', err);
      throw err;
    }
  }

  public async getCoffeeShop(): Promise<Member> {
    try {
      const result = await api.get('/member/coffee-shop');
      console.log('getCoffeeShop:', result);

      return result.data;
    } catch (err) {
      console.log('Error, getCoffeeShop:', err);
      throw err;
    }
  }

  public async getMemberDetail(): Promise<Member> {
    try {
      const result = await api.get('/member/detail');
      console.log('getMemberDetail:', result);

      const member: Member = result.data;
      localStorage.setItem('memberData', JSON.stringify(member));
      return member;
    } catch (err) {
      console.log('Error, getMemberDetail:', err);
      throw err;
    }
  }

  public async signup(input: MemberInput): Promise<Member> {
    try {
      const result = await api.post('/signup', input);
      console.log('signup:', result);

      const member: Member = result.data.member;
      persistAuthToken(result.data.access_token);
      localStorage.setItem('memberData', JSON.stringify(member));

      return member;
    } catch (err) {
      console.log('Error, signup:', err);
      throw err;
    }
  }

  public async login(input: LoginInput): Promise<Member> {
    try {
      const result = await api.post('/login', input);
      console.log('login:', result);

      const member: Member = result.data.member;
      persistAuthToken(result.data.access_token);
      localStorage.setItem('memberData', JSON.stringify(member));

      return member;
    } catch (err) {
      console.log('Error, login:', err);
      throw err;
    }
  }

  public async logout(): Promise<void> {
    try {
      const result = await api.post('/member/logout', {});
      console.log('logout:', result);

      localStorage.removeItem('memberData');
      document.cookie = 'accessToken=; path=/; max-age=0';
    } catch (err) {
      console.log('Error, logout:', err);
      throw err;
    }
  }

  public async updateMember(input: MemberUpdateInput): Promise<Member> {
    try {
      const formData = new FormData();
      formData.append('memberNick', input.memberNick || '');
      formData.append('memberPhone', input.memberPhone || '');
      formData.append('memberAddress', input.memberAddress || '');
      formData.append('memberDesc', input.memberDesc || '');
      formData.append('memberImage', input.memberImage || '');

      const result = await api.post('/member/update', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('updateMember:', result);

      const member: Member = result.data;
      localStorage.setItem('memberData', JSON.stringify(member));
      return member;
    } catch (err) {
      console.log('Error, updateMember:', err);
      throw err;
    }
  }
}

export default MemberService;
