import { Component, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexXAxis,
  ApexPlotOptions,
  ApexStroke,
} from 'ng-apexcharts';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

Chart.register(...registerables);

export interface Event {
  id: string;
  eventName: string;
  description: string;
  eventDate: string;
  location: string;
  type: string;
  category: string;
  eventVenue: string;
  peopleAttending: any[];
  peopleNotAttending: any[];
}

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
};

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule, ReactiveFormsModule],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss',
})
export class EventDetailsComponent {
  public chart: any;
  public barChart: any;
  public totalSumOfAttending: number = 0;
  public totalSumOfNotAttending: number = 0;
  public event: Event | undefined;
  @ViewChild('chart') apexchart?: ChartComponent;
  public chartOptions: Partial<ChartOptions> = {};
  public isChartLoaded: boolean = false;
  public roles: any;
  public userForm: FormGroup;
  public event_URL = 'https://67875a18c4a42c9161065296.mockapi.io/event';
  public user_URL = 'https://67875a18c4a42c9161065296.mockapi.io/user';
  public graphData: any;
  public config: any;
  public graphData2: any = {};
  public config2: any = {};

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    console.log('Photo', this.router.getCurrentNavigation()?.extras.state);

    this.userForm = this.fb.group({
      attendance: ['', [Validators.required]],
    });
  }

  findRole(role: String): boolean {
    if (role === 'user') {
      return true;
    } else {
      return false;
    }
  }

  onSubmit() {
    if (this.userForm.valid) {
      const attendanceValue = this.userForm.get('attendance')?.value;
      const username = localStorage.getItem('userData');
      console.log('Form Submitted:', attendanceValue);
      console.log('a', this.event);
      console.log('b', this.event?.eventName);
      if (username) {
        if (this.event && this.event.eventName) {
          if (attendanceValue === true) {
            this.updateEventAndUser('peopleAttending', username);
          } else if (attendanceValue === false) {
            this.updateEventAndUser('peopleNotAttending', username);
          }
        } else {
          console.error('Event does not exist or event name does not match');
        }
      } else {
        console.log('Username is not available.');
      }
    } else {
      console.log('Form is not valid');
    }
  }

  updateEventAndUser(
    attendanceType: 'peopleAttending' | 'peopleNotAttending',
    username: string
  ) {
    this.http.get<Event[]>(this.event_URL).subscribe((events: Event[]) => {
      this.event = this.route.snapshot.data['event'];

      if (!this.event) {
        console.error('Event data not found');
        return;
      }
      const eventToUpdate = events.find((e) => e.id === this.event?.id);

      if (!eventToUpdate) {
        console.error('Event not found in the database');
        return;
      }

      if (
        attendanceType === 'peopleAttending' &&
        !eventToUpdate.peopleNotAttending.includes(username)
      ) {
        if (!eventToUpdate.peopleAttending.includes(username)) {
          eventToUpdate.peopleAttending.push(username);
        }
      } else if (
        attendanceType === 'peopleNotAttending' &&
        !eventToUpdate.peopleAttending.includes(username)
      ) {
        if (!eventToUpdate.peopleNotAttending.includes(username)) {
          eventToUpdate.peopleNotAttending.push(username);
        }
      }

      this.http
        .put(`${this.event_URL}/${eventToUpdate.id}`, eventToUpdate)
        .subscribe({
          next: (response) => {
            console.log('Event updated successfully:', response);
            alert('Event attendance status updated!');
          },
          error: (error) => {
            console.error('Error updating event:', error);
            alert('Error updating event attendance!');
          },
        });

      this.http.get<any[]>(this.user_URL).subscribe((users: any[]) => {
        const userToUpdate = users.find((u) => u.username === username);

        if (!userToUpdate) {
          console.error('User not found in the database');
          return;
        }

        const eventName = this.event?.eventName;

        if (attendanceType === 'peopleAttending') {
          if (!userToUpdate.eventAttend.includes(eventName)) {
            userToUpdate.eventAttend.push(eventName);
          }
        } else if (attendanceType === 'peopleNotAttending') {
          if (!userToUpdate.eventNotAttend.includes(eventName)) {
            userToUpdate.eventNotAttend.push(eventName);
          }
        }

        this.http
          .put(`${this.user_URL}/${userToUpdate.id}`, userToUpdate)
          .subscribe({
            next: (response) => {
              console.log('User updated successfully:', response);
              alert('User attendance status updated!');
            },
            error: (error) => {
              console.error('Error updating user:', error);
              alert('Error updating user attendance!');
            },
          });
      });
    });
  }

  attendingGender: {}[] = [];

  getAttendingGenders(people: any[]): void {
    this.authService.getUsersByUsernames(people).subscribe((users) => {
      this.attendingGender = users.map((user) => user.gender);
      console.log(this.attendingGender);
    });
  }

  public maleCount: number = 0;
  public femaleCount: number = 0;

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      console.log('Query Parameters:', params);
    });

    this.roles = localStorage.getItem('role');
    console.log('hello', this.roles);

    this.event = this.route.snapshot.data['event'];
    console.log('Resolved Event:', this.event?.peopleAttending);

    const peopleArray: any[] = this.event?.peopleAttending ?? [];
    this.getAttendingGenders(peopleArray);
    setTimeout(() => {
      console.log('abc', this.attendingGender);
      this.femaleCount = this.attendingGender.filter(
        (gender) => gender === 'female'
      ).length;
      this.maleCount = this.attendingGender.filter(
        (gender) => gender === 'male'
      ).length;

      console.log('Number of Females:', this.femaleCount);
      console.log('Number of Males:', this.maleCount);
    }, 1000);

    if (!this.event) {
      console.error(
        'Event data is not resolved. Check the resolver and route configuration.'
      );
      return;
    }

    const peopleAttending = this.event.peopleAttending?.length || 0;
    const peopleNotAttending = this.event.peopleNotAttending?.length || 0;

    this.totalSumOfAttending = peopleAttending;
    this.totalSumOfNotAttending = peopleNotAttending;

    setTimeout(() => {
      this.graphData = {
        labels: ['Attending', 'Not Attending'],
        datasets: [
          {
            label: 'Event Attendance Data',
            data: [this.totalSumOfAttending, this.totalSumOfNotAttending],
            backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
            hoverOffset: 4,
          },
        ],
      };

      this.config = {
        type: 'doughnut',
        data: this.graphData,
      };

      this.chart = new Chart('MyChart', this.config);
    }, 1500);

    setTimeout(() => {
      this.config2 = {
        type: 'bar',
        data: {
          labels: ['Male', 'Female'],
          datasets: [
            {
              label: 'Gender Data',
              data: [this.maleCount, this.femaleCount],
              backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(255, 159, 64, 0.2)',
              ],
              borderColor: ['rgb(255, 99, 132)', 'rgb(255, 159, 64)'],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      };

      this.barChart = new Chart('BarChart', this.config2);
    }, 1500);
  }
}
