import { Component, OnInit,  ChangeDetectorRef,ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../userService';
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
changeDetection: ChangeDetectionStrategy.OnPush
})
export class Users implements OnInit {

  users: any[] = [];

  keyword = '';
  isSearching = false;
selectedUser: any = null;
showModal = false;
  constructor(
    private userService : UserService,private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.searchUsers();
    this.cdr.detectChanges();
  }

  // 🔍 SEARCH
  searchUsers() {
    const params: any = {
      page: 0,
      size: 10
    };


    if (this.keyword?.trim()) {
      params.keyword = this.keyword.trim();
    }

    // this.userService.getUsers(params)
    //   .subscribe(res => this.users = res.content);
    //   this.filteredUsers = this.users;

  this.userService.getUsers(params)
    .subscribe(res => {
      console.log("DATA API:", res.content); // debug
      this.users = res.content;
      this.applyFilter();
        this.cdr.detectChanges();

    });
  }

  onKeywordChange(value: string) {
    this.keyword = value;
    this.searchUsers();
  }

  resetAndLoad() {
    this.keyword = '';
    this.searchUsers();
  }

  //  DELETE
deleteUser(id: number) {
  console.log("CLICK DELETE ID =", id);

  if (!confirm('Xóa user này?')) return;

  this.userService.deleteUser(id)
    .subscribe(() => this.searchUsers());
}
  // CREATE (demo nhanh)


  // ✏️ UPDATE (demo nhanh)
  updateUser(u: any) {
    const updated = {
      ...u,
      username: u.username + '_updated'
    };

    this.userService.updateUser(u.userid, updated)
      .subscribe(() => this.searchUsers());
  }

openEdit(u: any) {
  console.log("EDIT USER:", u);

  this.selectedUser = { ...u };
  this.showModal = true;
}

save() {
  console.log("selectedUser =", this.selectedUser);

  this.userService.updateUser(
    this.selectedUser.userId,   // ✔ ĐÚNG FIELD
    this.selectedUser
  ).subscribe(() => {
    this.showModal = false;
    this.searchUsers();
  });
}

newUser: any = {
  username: '',
  email: '',
  roleId: 3
};

showCreateModal = false;

openCreate() {
  this.newUser = {
    username: '',
    email: '',
    roleId: 3
  };
  this.showCreateModal = true;
}
createUser() {
  console.log("CREATE USER:", this.newUser);

  this.userService.createUser(this.newUser)
    .subscribe(() => {
      this.showCreateModal = false;
      this.searchUsers();
    });
}


filteredUsers: any[] = [];
roleFilter: string = '';

loadUsers() {
  // giả sử gọi API
  this.users = [];
  this.filteredUsers = this.users;
}

applyFilter() {
  this.filteredUsers = this.users.filter(u => {

    const matchKeyword =
      !this.keyword ||
      u.username?.toLowerCase().includes(this.keyword.toLowerCase()) ||
      u.email?.toLowerCase().includes(this.keyword.toLowerCase());

    const matchRole =
      !this.roleFilter ||
      this.getRoleName(u.roleId) === this.roleFilter;

    return matchKeyword && matchRole;
  });
}

getRoleName(roleId: number): string {
  switch (roleId) {
    case 1: return 'ADMIN';
    case 3: return 'USER';
    default: return 'UNKNOWN';
  }
}
}
